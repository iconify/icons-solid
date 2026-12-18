import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ig-81m7il.css';
import '../../css/o/oalnwybzg.css';
import '../../css/r/rosx8juuy.css';
import '../../css/u/u5jmkobyp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ig-81m7il"/><path class="oalnwybzg"/><path class="rosx8juuy"/><path clip-rule="evenodd" class="u5jmkobyp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:coffee-cup-01-solid"} {...others} />);
}

export default Component;
