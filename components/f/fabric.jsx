import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ud5w666tm.css';
import '../../css/y/y_0wxub0g.css';
import '../../css/f/f65akxb1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ud5w666tm"/><circle class="y_0wxub0g"/><path class="f65akxb1g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fabric"} {...others} />);
}

export default Component;
