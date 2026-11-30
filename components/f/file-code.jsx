import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/g/gz92ib4fz.css';
import '../../css/q/qutx04bea.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="k9uuk5biv"/><path class="gz92ib4fz"/><path class="qutx04bea"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:file-code"} {...others} />);
}

export default Component;
