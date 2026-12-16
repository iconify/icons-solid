import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/omo5xqbbd.css';
import '../../css/o/ol-kpp5cg.css';
import '../../css/t/tovzzzbuh.css';
import '../../css/g/g9dhttlon.css';
import '../../css/p/pxs307brl.css';
import '../../css/n/ntq1gpbek.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="omo5xqbbd wm-k"/><path class="ol-kpp5cg wm-s"/><path class="tovzzzbuh wm-shadow"/><path class="g9dhttlon wm-k"/><path class="pxs307brl wm-k"/><path class="ntq1gpbek wm-a"/><path class="qr4ochb5c wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:megaphone-off-engrave"} {...others} />);
}

export default Component;
