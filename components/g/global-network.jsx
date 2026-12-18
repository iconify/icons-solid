import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t88z8mbby.css';
import '../../css/p/pw26zbb4d.css';
import '../../css/j/j1-unv-pk.css';
import '../../css/p/pzvjl1v9w.css';
import '../../css/q/qfldkfbkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="t88z8mbby"/><circle class="pw26zbb4d"/><circle class="j1-unv-pk"/><circle class="pzvjl1v9w"/><path class="qfldkfbkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:global-network"} {...others} />);
}

export default Component;
