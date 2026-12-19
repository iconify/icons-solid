import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a2utwh3ee.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a2utwh3ee"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:stacked-bottom-2"} {...others} />);
}

export default Component;
