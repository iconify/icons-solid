import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rnxptdbtx.css';
import '../../css/g/g7y7dnbqe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rnxptdbtx"/><path class="g7y7dnbqe"/><line x1="12" x2="12" y1="7" y2="21"/><line x1="6.79" x2="17.21" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stool"} {...others} />);
}

export default Component;
