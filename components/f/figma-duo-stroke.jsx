import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lo2efjnbt.css';
import '../../css/x/xesq0wd5f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lo2efjnbt"/><path class="xesq0wd5f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:figma-duo-stroke"} {...others} />);
}

export default Component;
