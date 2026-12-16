import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ia6180bor.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qj4o45v7s.css';
import '../../css/u/u5yyu25eb.css';
import '../../css/d/de4j76vrj.css';
import '../../css/z/z62jm3bhu.css';
import '../../css/u/umdyzryrn.css';
import '../../css/g/g2q1g6bpj.css';
import '../../css/i/ikcfnfwke.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ia6180bor secondary"/><g class="dt0cm9dhy primary"><path class="qj4o45v7s"/><path class="u5yyu25eb"/><path class="de4j76vrj"/><path class="z62jm3bhu"/><path class="umdyzryrn"/><path class="g2q1g6bpj"/><path class="ikcfnfwke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:file-share-off-duo"} {...others} />);
}

export default Component;
