import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l7mb4j8hy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l7mb4j8hy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:banknote-wavy-dollar"} {...others} />);
}

export default Component;
