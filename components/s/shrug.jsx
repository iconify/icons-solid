import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf_uzibrc.css';
import '../../css/e/eb64xpb8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rf_uzibrc"/><path class="eb64xpb8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shrug"} {...others} />);
}

export default Component;
