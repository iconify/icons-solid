import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/abjfj1boq.css';
import '../../css/u/uvy0hk30z.css';
import '../../css/p/pwt6dbc5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="abjfj1boq"/><path class="uvy0hk30z"/><path class="pwt6dbc5c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wizard-hat"} {...others} />);
}

export default Component;
