import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/g/gmy46yozp.css';
import '../../css/r/rzc1s3bqg.css';
import '../../css/x/xc4afsmlv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="gmy46yozp"/><path class="rzc1s3bqg"/></g><path class="xc4afsmlv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ai-01-duo-solid"} {...others} />);
}

export default Component;
