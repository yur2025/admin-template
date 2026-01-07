<?php


/**
 * Clase de cifrado/descifrado simple.
 * Utiliza el cifrado/descifrado OpenSSL de PHP
 * @author Kamaly Acevedo <kacevedo@celmedia.cl>
 * @author Carlos Santis <csantis@celmedia.cl>
 */
class OpenSSLCryptoClass
{
    const INPUT_ENC_METHOD = 'AES-256-CBC';
    const KEY_ENC_METHOD = 'SHA256';

    private $app_key;
    private $iv;

    /**
     * Constructor de clave
     */
    public function __construct()
    {
        $this->app_key = hash(self::KEY_ENC_METHOD, getenv('appKey')); // llave de encriptacion
        $this->iv = substr(hash(self::KEY_ENC_METHOD, getenv('iv')), 0, 16);
    }

    /**
     * Encriptación de datos
     * @param string $input
     * @return string
     */
    public function encrypt($input)
    {
        $data = openssl_encrypt($input, self::INPUT_ENC_METHOD, $this->app_key, 0, $this->iv);
        return base64_encode($data);
    }

    /**
     * Desencriptación de datos
     * @param string $encrypted_input
     * @return string
     */
    public function decrypt($encrypted_input)
    {
        $data = base64_decode($encrypted_input);
        return openssl_decrypt($data, self::INPUT_ENC_METHOD, $this->app_key, 0, $this->iv);
    }

    /**
     * Desencriptación de datos [array]
     * @param array $arg_arr
     * @param boolean $arg_strict
     * @return array
     */
    public static function arr_decrypt($arg_arr = [], $arg_strict = false)
    {
        $dec = new OpenSSLCryptoClass();
        foreach ($arg_arr as $key => $value) {
            $arg_arr[$key] = !$arg_strict ? ($dec->decrypt(trim($value)) ?: $value) : $dec->decrypt(trim($value));
        }
        return $arg_arr;
    }

    /**
     * Encriptación de datos [array]
     * @param array $arg_arr
     * @param boolean $arg_strict
     * @return array
     */
    public static function arr_encrypt($arg_arr = [], $arg_strict = false)
    {
        $dec = new OpenSSLCryptoClass();
        foreach ($arg_arr as $key => $value) {
            $arg_arr[$key] = !$arg_strict ? ($dec->encrypt(trim($value)) ?: $value) : $dec->encrypt(trim($value));
        }
        return $arg_arr;
    }
}
