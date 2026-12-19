import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c92uh3dai.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c92uh3dai"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shopping-bag-3"} {...others} />);
}

export default Component;
