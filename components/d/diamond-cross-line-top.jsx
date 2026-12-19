import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fm2f1lnqk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fm2f1lnqk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:diamond-cross-line-top"} {...others} />);
}

export default Component;
