import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mmsi4r77x.css';
import '../../css/s/spjd0zbzz.css';
import '../../css/o/ol-kpp5cg.css';
import '../../css/v/v_ol-zbmc.css';
import '../../css/a/aflf6sr1x.css';
import '../../css/d/d2_0c3bwi.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="mmsi4r77x wm-k"/><path class="spjd0zbzz wm-a"/><path class="ol-kpp5cg wm-s"/><path class="v_ol-zbmc wm-shadow"/><path class="aflf6sr1x wm-k"/><path class="d2_0c3bwi wm-a"/><path class="qr4ochb5c wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:umbrella-off-engrave"} {...others} />);
}

export default Component;
