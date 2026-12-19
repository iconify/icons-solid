import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j_jqb7yhi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j_jqb7yhi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:money-bag-yen"} {...others} />);
}

export default Component;
