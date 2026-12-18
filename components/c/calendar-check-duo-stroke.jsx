import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o72yvpbke.css';
import '../../css/m/m5pz3y6hx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o72yvpbke"/><path class="m5pz3y6hx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:calendar-check-duo-stroke"} {...others} />);
}

export default Component;
