import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sxv2n9pdj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sxv2n9pdj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:table-border-bottom"} {...others} />);
}

export default Component;
