import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eky8l3jvt.css';
import '../../css/m/ms64eobjx.css';
import '../../css/j/juji-lbjb.css';
import '../../css/w/wn6o79biy.css';
import '../../css/m/m4fxonh5x.css';
import '../../css/o/o4u448b-v.css';
import '../../css/o/obl30h3zg.css';
import '../../css/v/vp0n6db-s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eky8l3jvt wm-shadow"/><path class="ms64eobjx wm-k"/><path class="juji-lbjb wm-k"/><path class="wm-k wn6o79biy"/><path class="m4fxonh5x wm-k"/><path class="o4u448b-v wm-shine"/><path class="obl30h3zg wm-k"/><path class="vp0n6db-s wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:person-walking"} {...others} />);
}

export default Component;
