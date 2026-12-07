import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1jda_tak.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="n1jda_tak"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:giraffe-behind-barred-fence"} {...others} />);
}

export default Component;
