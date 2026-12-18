import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/k/kgny0gv9p.css';
import '../../css/e/eveygebuw.css';
import '../../css/w/wu-2fgbxv.css';
import '../../css/a/a13knob1r.css';
import '../../css/q/qarj4fbcl.css';
import '../../css/p/pmdlombwp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="kgny0gv9p"/><path class="eveygebuw"/><path class="wu-2fgbxv"/><path class="a13knob1r"/><path class="qarj4fbcl"/><path class="pmdlombwp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:gas-fee"} {...others} />);
}

export default Component;
