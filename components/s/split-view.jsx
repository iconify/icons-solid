import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/o/oth6djvqp.css';
import '../../css/a/ancfnub6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="om4lnzbpu"/><path class="oth6djvqp"/><path class="ancfnub6u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:split-view"} {...others} />);
}

export default Component;
