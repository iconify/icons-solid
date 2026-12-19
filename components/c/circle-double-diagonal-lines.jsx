import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xzk6tab2y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xzk6tab2y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-double-diagonal-lines"} {...others} />);
}

export default Component;
