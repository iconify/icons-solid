import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jpyhyykyr.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="jpyhyykyr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:dog-sitting-behind-barred-fence"} {...others} />);
}

export default Component;
