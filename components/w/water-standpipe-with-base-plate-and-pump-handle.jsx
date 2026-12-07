import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o-3fk-b-p.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="o-3fk-b-p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:water-standpipe-with-base-plate-and-pump-handle"} {...others} />);
}

export default Component;
