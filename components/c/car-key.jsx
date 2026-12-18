import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jacy6yqne.css';
import '../../css/q/qn14sk97c.css';
import '../../css/n/nky1tstqg.css';
import '../../css/h/hpa1zbc-n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jacy6yqne"/><path class="qn14sk97c"/><circle class="nky1tstqg"/><circle class="hpa1zbc-n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:car-key"} {...others} />);
}

export default Component;
