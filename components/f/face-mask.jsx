import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a6gda0b4f.css';
import '../../css/m/mrbh8acap.css';
import '../../css/e/e7mh5wbxf.css';
import '../../css/w/woa_to05x.css';
import '../../css/k/ks-pweb1s.css';
import '../../css/p/pgo4c0bnt.css';
import '../../css/o/oxd4agbii.css';
import '../../css/l/l5js5wbbs.css';
import '../../css/s/shpixtgcg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a6gda0b4f wm-shadow"/><path class="mrbh8acap wm-a"/><path class="e7mh5wbxf wm-k"/><path class="wm-k woa_to05x"/><path class="ks-pweb1s wm-k"/><path class="pgo4c0bnt wm-k"/><path class="oxd4agbii wm-k"/><path class="l5js5wbbs wm-shine"/><path class="shpixtgcg wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:face-mask"} {...others} />);
}

export default Component;
