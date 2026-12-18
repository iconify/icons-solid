import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g2mt9y20r.css';
import '../../css/u/uag73mbvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="6.5" x2="6.5" y1="20" y2="4"/><path class="g2mt9y20r"/><line x1="15.5" x2="19.5" y1="10" y2="10"/><circle class="uag73mbvp"/><line x1="18.69" x2="16.25" y1="17.74" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sort-numeric-ascending"} {...others} />);
}

export default Component;
