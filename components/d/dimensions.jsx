import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s6ma82b6i.css';
import '../../css/o/ot6ztycrl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="s6ma82b6i"/><path class="ot6ztycrl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:dimensions"} {...others} />);
}

export default Component;
