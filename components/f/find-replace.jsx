import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ukc13_t1f.css';
import '../../css/h/hp6iqmbcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ukc13_t1f"/><line x1="15.5" x2="20.5" y1="15.5" y2="20.5"/><path class="hp6iqmbcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:find-replace"} {...others} />);
}

export default Component;
