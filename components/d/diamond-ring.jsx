import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vsz-o8bnv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vsz-o8bnv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:diamond-ring"} {...others} />);
}

export default Component;
