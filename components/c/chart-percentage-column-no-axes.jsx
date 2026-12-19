import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qz9cvkb8x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qz9cvkb8x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chart-percentage-column-no-axes"} {...others} />);
}

export default Component;
