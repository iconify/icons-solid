import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u6yu1gbby.css';
import '../../css/r/r24s71b5t.css';
import '../../css/r/r7bi4zbei.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u6yu1gbby"/><path class="r24s71b5t"/><path class="r7bi4zbei"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-thermometer-duo-solid"} {...others} />);
}

export default Component;
