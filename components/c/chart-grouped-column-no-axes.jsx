import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iyl_3hc9e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iyl_3hc9e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chart-grouped-column-no-axes"} {...others} />);
}

export default Component;
