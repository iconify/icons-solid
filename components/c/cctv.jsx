import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n5n0fxlag.css';
import '../../css/e/ehjt8abph.css';
import '../../css/g/gdegl0biq.css';
import '../../css/b/bpc6rbk9j.css';
import '../../css/v/vm-uphbwy.css';
import '../../css/k/kx9mucopu.css';
import '../../css/s/sz7idac_f.css';
import '../../css/p/pjvo2ab2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="n5n0fxlag"/><path class="ehjt8abph"/><path class="gdegl0biq wm-shine"/><path class="bpc6rbk9j wm-k"/><path class="vm-uphbwy wm-a"/><path class="kx9mucopu"/><path class="sz7idac_f"/><path class="pjvo2ab2m wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cctv"} {...others} />);
}

export default Component;
