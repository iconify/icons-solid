import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o_5cm8wax.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o_5cm8wax"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pie-chart"} {...others} />);
}

export default Component;
