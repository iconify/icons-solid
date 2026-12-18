import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to_8kbctk.css';
import '../../css/i/iiqzyreqn.css';
import '../../css/o/o5ld69bgg.css';
import '../../css/y/yhdvlob1t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="to_8kbctk"/><path class="iiqzyreqn"/><path class="o5ld69bgg"/><path class="yhdvlob1t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ufo-solid"} {...others} />);
}

export default Component;
