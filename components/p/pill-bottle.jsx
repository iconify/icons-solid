import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wr6jqprto.css';
import '../../css/z/zm1-m4fsa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wr6jqprto"/><path class="zm1-m4fsa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pill-bottle"} {...others} />);
}

export default Component;
