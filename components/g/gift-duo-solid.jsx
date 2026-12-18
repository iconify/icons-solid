import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/x/xr6ufbc_g.css';
import '../../css/o/o7k9df2yn.css';
import '../../css/o/orsrlcbhg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="xr6ufbc_g"/><path class="o7k9df2yn"/></g><path class="orsrlcbhg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:gift-duo-solid"} {...others} />);
}

export default Component;
