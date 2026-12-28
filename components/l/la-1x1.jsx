import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i4xydol5b.css';
import '../../css/o/osg468bav.css';
import '../../css/d/d1u8afe7m.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="i4xydol5b"/><path class="osg468bav"/><circle class="d1u8afe7m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:la-1x1"} {...others} />);
}

export default Component;
