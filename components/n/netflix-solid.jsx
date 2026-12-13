import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/biz4j8b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="biz4j8b8x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:netflix-solid"} {...others} />);
}

export default Component;
