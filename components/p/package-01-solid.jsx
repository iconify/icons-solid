import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qwtbesbvl.css';
import '../../css/w/wolz1jbpp.css';
import '../../css/z/z5xsu19jp.css';
import '../../css/o/o08lehbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qwtbesbvl"/><path class="wolz1jbpp"/><path class="z5xsu19jp"/><path class="o08lehbgq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:package-01-solid"} {...others} />);
}

export default Component;
