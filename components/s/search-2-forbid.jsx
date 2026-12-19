import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/ck7gi9geh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ck7gi9geh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:search-2-forbid"} {...others} />);
}

export default Component;
