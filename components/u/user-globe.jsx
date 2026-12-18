import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/r/r5whcp8tt.css';
import '../../css/t/tn7kwvsgi.css';
import '../../css/k/k9_82-bkl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="r5whcp8tt"/><circle class="tn7kwvsgi"/><line x1="12.25" x2="21.25" y1="16.25" y2="16.25"/><path class="k9_82-bkl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-globe"} {...others} />);
}

export default Component;
