import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xu_hsdf8l.css';
import '../../css/o/oz4-nvb_h.css';
import '../../css/e/e31u1ebin.css';
import '../../css/l/laueg5_bc.css';
import '../../css/w/w8cwwacdn.css';
import '../../css/m/m4giy5bta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xu_hsdf8l"/><path class="oz4-nvb_h"/><path class="e31u1ebin"/><path class="laueg5_bc"/><path class="w8cwwacdn"/><path class="m4giy5bta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-square-3"} {...others} />);
}

export default Component;
