import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rvmd01jts.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="rvmd01jts"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:bison-behind-barred-fence"} {...others} />);
}

export default Component;
