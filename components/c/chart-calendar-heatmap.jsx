import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dhvqx7bsl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dhvqx7bsl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chart-calendar-heatmap"} {...others} />);
}

export default Component;
