import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/akmit_ede.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="akmit_ede"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:sort-arrow-down-z-a"} {...others} />);
}

export default Component;
