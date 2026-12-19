import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lta8b5y_f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lta8b5y_f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-corner-chevron-right"} {...others} />);
}

export default Component;
