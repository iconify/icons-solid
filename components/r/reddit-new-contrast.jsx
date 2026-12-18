import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/w/wroxl0bch.css';
import '../../css/x/xue88rbpl.css';
import '../../css/m/mlmp5cb5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="wroxl0bch"/><path class="xue88rbpl"/></g><path class="mlmp5cb5d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:reddit-new-contrast"} {...others} />);
}

export default Component;
