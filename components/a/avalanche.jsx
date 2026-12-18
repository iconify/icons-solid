import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/inm7gacne.css';
import '../../css/z/z6mvjfbmy.css';
import '../../css/l/liyse9bzx.css';
import '../../css/o/o2dxcobgz.css';
import '../../css/c/cqf4a8b8s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="inm7gacne"/><path class="z6mvjfbmy"/><circle class="liyse9bzx"/><circle class="o2dxcobgz"/><circle class="cqf4a8b8s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:avalanche"} {...others} />);
}

export default Component;
