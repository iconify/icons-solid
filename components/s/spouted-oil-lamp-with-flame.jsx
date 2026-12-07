import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wv5t87b6g.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="wv5t87b6g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:spouted-oil-lamp-with-flame"} {...others} />);
}

export default Component;
