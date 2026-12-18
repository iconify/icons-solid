import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g1nbhe1lh.css';
import '../../css/l/lgxiwgmzy.css';
import '../../css/b/bwfyn9d1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="g1nbhe1lh"/><path class="lgxiwgmzy"/><circle class="bwfyn9d1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:money-clip"} {...others} />);
}

export default Component;
