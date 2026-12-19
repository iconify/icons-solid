import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dl-eyn1dy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dl-eyn1dy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-3-blocks-plus"} {...others} />);
}

export default Component;
