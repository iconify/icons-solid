import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nyb6zf3uf.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="nyb6zf3uf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:three-point-five-inch-floppy-disk"} {...others} />);
}

export default Component;
