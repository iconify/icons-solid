import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bh5wc66gn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bh5wc66gn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-circle-down-bold"} {...others} />);
}

export default Component;
