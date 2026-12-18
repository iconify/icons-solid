import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mv49b7kud.css';
import '../../css/j/juw7pl-xt.css';
import '../../css/c/chrg4-b0i.css';
import '../../css/g/gwldqt31a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="mv49b7kud"/><path class="juw7pl-xt"/><path class="chrg4-b0i"/><path class="gwldqt31a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:palette"} {...others} />);
}

export default Component;
