import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zeqy2bimh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zeqy2bimh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:signpost-2"} {...others} />);
}

export default Component;
